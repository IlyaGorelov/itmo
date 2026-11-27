package objects.models;

import java.time.Instant;
import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.List;

import org.springframework.stereotype.Component;

@Component
public class ResultsBean {

    private final List<Result> results = new ArrayList<>();

    private Instant lastClearTime;

    public Statistics getStatistics() {
        int total = results.size();

        int hits = (int) results.stream()
                .filter(Result::isCheckingResult)
                .count();

        return new Statistics(
                total,
                hits,
                total - hits,
                lastClearTime);
    }

    public void clear() {
        results.clear();
        lastClearTime = Instant.now();
    }

    public List<Result> getResults() {
        return results;
    }

    public void addResult(Result result) {
        results.add(result);
    }
}
