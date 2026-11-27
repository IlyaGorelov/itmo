package objects.models;

import java.util.ArrayList;
import java.util.List;

public class ResultsBean {

    private final List<Result> results = new ArrayList<>();

    public List<Result> getResults() {
        return results;
    }

    public void addResult(Result result) {
        results.add(result);
    }

    public void clear() {
        results.clear();
    }
}
