package objects.servlets;

import java.io.IOException;

import jakarta.servlet.ServletException;
import jakarta.servlet.annotation.WebServlet;
import jakarta.servlet.http.*;
import objects.models.ResultsBean;

@WebServlet("/controller")
public class ControllerServlet extends HttpServlet {

    @Override
    protected void doPost(
            HttpServletRequest request,
            HttpServletResponse response) throws ServletException, IOException {

        HttpSession session = request.getSession();

        saveExecutionStartTime(session);
        saveFormData(session, request);

        if (isClearRequest(request)) {
            clearResults(request, response);
            return;
        }

        getResultsBean(request);

        if (hasPoint(request)) {
            request.getRequestDispatcher("/area-check")
                    .forward(request, response);
        } else {
            request.getRequestDispatcher("/index.jsp")
                    .forward(request, response);
        }
    }

    private void saveExecutionStartTime(HttpSession session) {
        session.setAttribute("executionStartTime", System.nanoTime());
    }

    private void saveFormData(
            HttpSession session,
            HttpServletRequest request) {

        String x = request.getParameter("x");
        String y = request.getParameter("y");
        String r = request.getParameter("r");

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

    private boolean isClearRequest(HttpServletRequest request) {
        return "clear".equals(request.getParameter("action"));
    }

    private void clearResults(
            HttpServletRequest request,
            HttpServletResponse response) throws IOException {

        getResultsBean(request).clear();

        response.sendRedirect(request.getContextPath());
    }

    private boolean hasPoint(HttpServletRequest request) {
        return request.getParameter("x") != null
                && request.getParameter("y") != null
                && request.getParameter("r") != null;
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