package objects.models;

public class PointChecker {
    public static boolean checkPoint(Point point) {
        return checkUpperRightCorner(point.x(), point.y(), point.r()) ||
                checkBottomRightCorner(point.x(), point.y(), point.r()) ||
                checkUpperLeftCorner(point.x(), point.y(), point.r());
    }

    private static boolean checkUpperLeftCorner(int x, double y, double r) {
        return -r <= x && x <= 0 && 0 <= y && y <= r;
    }

    private static boolean checkUpperRightCorner(int x, double y, double r) {
        if (0 <= x && x <= r && 0 <= y && y <= r) {
            return y <= -x + r;

        }
        return false;
    }

    private static boolean checkBottomRightCorner(int x, double y, double r) {
        if (x >= 0 && x <= r && y <= 0 && y >= -r) {
            return x * x + y * y <= r * r;
        }

        return false;
    }
}