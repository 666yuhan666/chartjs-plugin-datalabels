# Edge Margin (Vertical Bar)

Demonstrates how to use `edgeMargin` with `clamp` to prevent labels from touching or being clipped at chart area boundaries, especially useful in small charts.

This example shows a stacked vertical bar chart with labels positioned at the top of bars. Values near 0 and 100 (chart boundaries) demonstrate how `edgeMargin` keeps labels readable.

```js chart-editor
// <block:setup:2>
var labels = ['A', 'B', 'C', 'D', 'E'];

Utils.srand(8);
// </block:setup>

var config = /* <block:config:0> */ {
  type: 'bar',
  data: {
    labels: labels,
    datasets: [{
      backgroundColor: Utils.color(0),
      data: [5, 25, 50, 75, 95],
      datalabels: {
        align: 'end',
        anchor: 'end',
        backgroundColor: 'rgba(255, 255, 255, 0.8)',
        borderColor: Utils.color(0),
        borderRadius: 4,
        borderWidth: 2,
        clamp: true,
        color: Utils.color(0),
        edgeMargin: 6,
        font: {
          weight: 'bold'
        },
        formatter: function(value) {
          return value + '%';
        },
        offset: 4,
        padding: 4
      }
    }]
  },
  options: {
    plugins: {
      datalabels: {
        display: true
      }
    },

    // Core options
    aspectRatio: 5 / 3,
    layout: {
      padding: 0
    },
    scales: {
      x: {
        stacked: true
      },
      y: {
        min: 0,
        max: 100,
        stacked: true
      }
    }
  }
} /* </block:config> */;

var actions = [
  {
    name: 'Toggle edgeMargin: 0/6',
    handler: function(chart) {
      var dataset = chart.data.datasets[0];
      var current = dataset.datalabels.edgeMargin;
      dataset.datalabels.edgeMargin = current === 0 ? 6 : 0;
      chart.update();
    }
  },
  {
    name: 'Toggle clamp',
    handler: function(chart) {
      var dataset = chart.data.datasets[0];
      dataset.datalabels.clamp = !dataset.datalabels.clamp;
      chart.update();
    }
  },
  {
    name: 'Randomize',
    handler: function(chart) {
      chart.data.datasets.forEach(function(dataset, i) {
        dataset.data = dataset.data.map(function() {
          return Math.round(Utils.rand(0, 100));
        });
      });
      chart.update();
    }
  }
];

module.exports = {
  actions: actions,
  config: config,
};
```
