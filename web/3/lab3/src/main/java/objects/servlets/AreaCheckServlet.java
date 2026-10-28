package objects.servlets;

import java.io.IOException;
import java.time.Instant;

import jakarta.servlet.ServletException;
import jakarta.servlet.annotation.WebServlet;
import jakarta.servlet.http.*;
import objects.models.Point;
import objects.models.PointChecker;
import objects.models.PointValidator;
import objects.models.Result;
import objects.models.ResultsBean;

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

                long startTime = (long) request.getSession()
                                .getAttribute("startExecutionTime");

                long executionTimeMs = (System.nanoTime() - startTime) / 1_000_000;

                Result result = createResult(point, checkingResult, executionTimeMs);

                addResult(request, result);

                request.setAttribute("result", result);

                request.getRequestDispatcher("/result.jsp")
                                .forward(request, response);
        }

        private Result createResult(
                        Point point,
                        boolean checkingResult,
                        long executionTimeMs) {

                return new Result(
                                point.x(),
                                point.y(),
                                point.r(),
                                checkingResult,
                                Instant.now(),
                                executionTimeMs);
        }

        private void addResult(
                        HttpServletRequest request,
                        Result result) {

                ResultsBean results = (ResultsBean) request.getSession()
                                .getAttribute("results");

                results.addResult(result);
        }

}