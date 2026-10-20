package objects.servlets;

import java.io.IOException;

import jakarta.servlet.ServletException;
import jakarta.servlet.annotation.WebServlet;
import jakarta.servlet.http.*;
import objects.ResultsBean;

@WebServlet("/controller")
public class ControllerServlet extends HttpServlet {
    @Override
    protected void doPost(
            HttpServletRequest request,
            HttpServletResponse response) throws ServletException, IOException {

        HttpSession session = request.getSession();
        session.setAttribute("startExecutionTime", System.nanoTime());

        String x = request.getParameter("x");
        String y = request.getParameter("y");
        String r = request.getParameter("r");

        setFormAttributes(session, x, y, r);

        ResultsBean results = getResultsBean(request);

        if ("clear".equals(request.getParameter("action"))) {
            results.clear();
            response.sendRedirect(request.getContextPath() + "");
            return;
        }

        boolean hasPoint = request.getParameter("x") != null
                && request.getParameter("y") != null
                && request.getParameter("r") != null;

        if (hasPoint) {
            request.getRequestDispatcher("/area-check")
                    .forward(request, response);
        } else {
            request.getRequestDispatcher("/index.jsp")
                    .forward(request, response);
        }
    }

    private void setFormAttributes(
            HttpSession session,
            String x,
            String y,
            String r) {
        if (x != null) {
            session.setAttribute("formX", x);
        }
        if (y != null) {
            session.setAttribute("formY", y);
        }
        if (r != null && !r.isBlank()) {
            session.setAttribute("formR", r);
        }
    }

    private ResultsBean getResultsBean(HttpServletRequest request) {
        HttpSession session = request.getSession();

        ResultsBean results = (ResultsBean) session.getAttribute("results");

        if (results == null) {
            results = new ResultsBean();
            session.setAttribute("results", results);
        }

        return results;
    }
}
