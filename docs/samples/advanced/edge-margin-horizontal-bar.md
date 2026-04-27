# Edge Margin (Horizontal Bar)

Demonstrates `edgeMargin` usage with horizontal bar charts (`indexAxis: 'y'`). Horizontal bars often have labels positioned at the start/end of bars, making `edgeMargin` particularly useful when values are near the chart boundaries.

This example shows:
- Horizontal bar chart with negative values
- Labels positioned at both `start` and `end` anchors
- `edgeMargin` preventing labels from touching left/right chart edges

```js chart-editor
// <block:setup:2>
var labels = ['Category 1', 'Category 2', 'Category 3', 'Category 4', 'Category 5'];

Utils.srand(12);
// </block:setup>

var config = /* <block:config:0> */ {
  type: 'bar',
  data: {
    labels: labels,
    datasets: [{
      backgroundColor: Utils.color(1),
      data: [-95, -50, 0, 50, 95],
      datalabels: {
        align: 'end',
        anchor: 'end',
        backgroundColor: 'rgba(255, 255, 255, 0.9)',
        borderColor: Utils.color(1),
        borderRadius: 4,
        borderWidth: 2,
        clamp: true,
        color: Utils.color(1),
        edgeMargin: {
          left: 8,
          right: 8,
          top: 4,
          bottom: 4
        },
        font: {
          weight: 'bold'
        },
        formatter: function(value) {
          return value + ' pts';
        },
        offset: 6,
        padding: 6
      }
    }]
  },
  options: {
    indexAxis: 'y',
    plugins: {
      datalabels: {
        display: true
      }
    },

    // Core options
    aspectRatio: 3 / 5,
    layout: {
      padding: 0
    },
    scales: {
      x: {
        min: -100,
        max: 100
      },
      y: {
        stacked: true
      }
    }
  }
} /* </block:config> */;

var actions = [
  {
    name: 'Toggle edgeMargin',
    handler: function(chart) {
      var dataset = chart.data.datasets[0];
      var current = dataset.datalabels.edgeMargin;
      dataset.datalabels.edgeMargin = (current && current.left === 8)
        ? 0
        : {left: 8, right: 8, top: 4, bottom: 4};
      chart.update();
    }
  },
  {
    name: 'Toggle anchor: start/end',
    handler: function(chart) {
      var dataset = chart.data.datasets[0];
      var current = dataset.datalabels.anchor;
      dataset.datalabels.anchor = current === 'start' ? 'end' : 'start';
      chart.update();
    }
  },
  {
    name: 'Randomize',
    handler: function(chart) {
      chart.data.datasets.forEach(function(dataset, i) {
        dataset.data = dataset.data.map(function() {
          return Math.round(Utils.rand(-95, 95));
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
