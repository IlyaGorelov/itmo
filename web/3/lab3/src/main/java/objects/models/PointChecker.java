package objects.models;

public class PointChecker {
    public static boolean checkPoint(Point point) {
        return checkBottomLeftCorner(point.x(), point.y(), point.r()) ||
                checkBottomRightCorner(point.x(), point.y(), point.r()) ||
                checkUpperLeftCorner(point.x(), point.y(), point.r());
    }

    private static boolean checkUpperLeftCorner(int x, double y, double r) {
        if (x >= -r / 2 && x <= 0 && y >= 0 && y <= r / 2) {
            return y <= x + r / 2;
        }
        return false;
    }

    private static boolean checkBottomLeftCorner(int x, double y, double r) {
        if (x <= 0 && x >= -r / 2 && y <= 0 && y >= -r / 2) {
            return r * r / 4 >= x * x + y * y;
        }
        return false;
    }

    private static boolean checkBottomRightCorner(int x, double y, double r) {
        if (x >= 0 && x <= r && y >= 0 && y <= r / 2) {
            return true;
        }

        return false;
    }
}