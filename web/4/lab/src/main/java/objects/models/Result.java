package objects.models;

import java.time.Instant;

public record Result(int x,
        double y,
        double r,
        boolean checkingResult,
        Instant currentTime,
        long executionTimeMs) {
    public int getX() {
        return x;
    }

    public double getY() {
        return y;
    }

    public double getR() {
        return r;
    }

    public boolean isCheckingResult() {
        return checkingResult;
    }

    public Instant getCurrentTime() {
        return currentTime;
    }

    public long getExecutionTimeMs() {
        return executionTimeMs;
    }
}