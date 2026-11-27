package objects.controllers;

import java.time.Instant;

import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Controller;
import org.springframework.ui.Model;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.ResponseBody;
import org.springframework.web.server.ResponseStatusException;

import objects.models.Point;
import objects.models.PointChecker;
import objects.models.PointValidator;
import objects.models.Result;
import objects.models.ResultsBean;

@Controller
public class FormController {

    private final ResultsBean resultsBean;

    public FormController(ResultsBean resultsBean) {
        this.resultsBean = resultsBean;
    }

    @GetMapping("/")
    public String showForm(Model model) {
        model.addAttribute("results", resultsBean.getResults());
        return "form";
    }

    @PostMapping("/controller")
    @ResponseBody
    public Result submit(
            @RequestParam("x") int x,
            @RequestParam("y") double y,
            @RequestParam("r") int r) {

        long start = System.nanoTime();

        var point = new Point(x, y, r);

        if (!PointValidator.isValid(point))
            throw new ResponseStatusException(
                    HttpStatus.BAD_REQUEST,
                    "Parameters out of bounds");

        boolean hit = PointChecker.checkPoint(point);

        long executionTimeMs = (System.nanoTime() - start) / 1_000_000;

        Result result = new Result(
                x,
                y,
                r,
                hit,
                Instant.now(),
                executionTimeMs);

        resultsBean.addResult(result);

        return result;
    }
}