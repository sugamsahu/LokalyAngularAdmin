import * as Highcharts from "highcharts";

// Highcharts 11 changed its default colours. Keep the ones the panel's charts
// have always used (the Highcharts 8 palette).
Highcharts.setOptions({
  colors: [
    "#7cb5ec", "#434348", "#90ed7d", "#f7a35c", "#8085e9",
    "#f15c80", "#e4d354", "#2b908f", "#f45b5b", "#91e8e1",
  ],
});
