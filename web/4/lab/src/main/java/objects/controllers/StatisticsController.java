package objects.controllers;

import org.springframework.stereotype.Controller;
import org.springframework.ui.Model;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;

import objects.models.ResultsBean;

@Controller
public class StatisticsController {

    private final ResultsBean resultsBean;

    public StatisticsController(ResultsBean resultsBean) {
        this.resultsBean = resultsBean;
    }

    @GetMapping("/statistics")
    public String showStatistics(Model model) {
        model.addAttribute("statistics", resultsBean.getStatistics());
        return "statistics";
    }

    @PostMapping("/clear")
    public String clear() {
        resultsBean.clear();
        return "redirect:/statistics";
    }
}