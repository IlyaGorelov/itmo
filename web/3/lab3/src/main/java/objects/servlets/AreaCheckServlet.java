package objects.servlets;

import java.io.IOException;
import java.time.Instant;

import jakarta.servlet.ServletException;
import jakarta.servlet.annotation.WebServlet;
import jakarta.servlet.http.*;

import objects.Point;
import objects.PointChecker;
import objects.PointValidator;
import objects.Result;
import objects.ResultsBean;

@WebServlet("/area-check")
public class AreaCheckServlet extends HttpServlet {

        @Override
        protected void doPost(
                        HttpServletRequest request,
                        HttpServletResponse response)
                        throws ServletException, IOException {

                Point point;

                try {
                        point = Point.parsePoint(request);
                } catch (IllegalArgumentException e) {
                        response.sendError(
                                        HttpServletResponse.SC_BAD_REQUEST,
                                        e.getMessage());
                        return;
                }

                if (!PointValidator.isValid(point)) {
                        response.sendError(
                                        HttpServletResponse.SC_BAD_REQUEST,
                                        "Invalid parameters");
                        return;
                }

                boolean checkingResult = PointChecker.checkPoint(point);

                long startTime = (long) request.getSession().getAttribute("startExecutionTime");
                long executionTimeMs = (System.nanoTime() - startTime) / 1_000_000;

                Result result = new Result(
                                point.x(),
                                point.y(),
                                point.r(),
                                checkingResult,
                                Instant.now(),
                                executionTimeMs);

                ResultsBean results = (ResultsBean) request.getSession()
                                .getAttribute("results");

                results.addResult(result);

                request.setAttribute("result", result);

                request.getRequestDispatcher("/result.jsp")
                                .forward(request, response);
        }
}