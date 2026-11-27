package objects.models;

import java.time.Instant;

public class Statistics {

    private final int totalPoints;
    private final int hits;
    private final int misses;
    private final Instant lastClearTime;

    public Statistics(int totalPoints, int hits, int misses,
            Instant lastClearTime) {
        this.totalPoints = totalPoints;
        this.hits = hits;
        this.misses = misses;
        this.lastClearTime = lastClearTime;
    }

    public int getTotalPoints() {
        return totalPoints;
    }

    public int getHits() {
        return hits;
    }

    public int getMisses() {
        return misses;
    }

    public Instant getLastClearTime() {
        return lastClearTime;
    }
}
