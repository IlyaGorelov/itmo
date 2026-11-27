package objects.models;

public class PointValidator {
    public static boolean isValid(Point point) {
        return isXValid(point.x()) && isYValid(point.y()) && isRValid(point.r());
    }

    private static boolean isXValid(int x) {
        return -4 <= x && x <= 4;
    }

    private static boolean isYValid(double y) {
        return -5 <= y && y <= 5;
    }

    private static boolean isRValid(double r) {
        float start = 1;
        float end = 3;
        float step = 0.5f;

        for (; start <= end;) {
            if (r == end) {
                return true;
            }
            end -= step;
        }

        return false;
    }
}