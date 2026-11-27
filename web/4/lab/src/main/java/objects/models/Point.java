package objects.models;

import jakarta.servlet.http.HttpServletRequest;

public record Point(int x, double y, double r) {
    public static Point parsePoint(HttpServletRequest request) {
        String xValue = request.getParameter("x");
        String yValue = request.getParameter("y");
        String rValue = request.getParameter("r");

        if (xValue == null || yValue == null || rValue == null) {
            throw new IllegalArgumentException("Parameters x, y, and r are required");
        }

        try {
            int x = Integer.parseInt(xValue);
            double y = Double.parseDouble(yValue);
            double r = Double.parseDouble(rValue);

            return new Point(x, y, r);
        } catch (NumberFormatException e) {
            throw new IllegalArgumentException("x must be integer, y and r must be numbers");
        }
    }
}