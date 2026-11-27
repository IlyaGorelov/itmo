package objects.models;

public class PointValidator {
    public static boolean isValid(Point point) {
        return isXValid(point.x()) && isYValid(point.y()) && isRValid(point.r());
    }

    private static boolean isXValid(int x) {
        return -5 <= x && x <= 3;
    }

    private static boolean isYValid(double y) {
        return -3 <= y && y <= 5;
    }

    private static boolean isRValid(int r) {
        return 1 <= r && r <= 5;
    }
}