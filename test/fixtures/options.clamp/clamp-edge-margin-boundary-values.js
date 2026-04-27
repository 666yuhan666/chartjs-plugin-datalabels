var datasets = [];
var values = [95, 50, 10];

var configs = [
  {margin: undefined, label: 'undefined'},
  {margin: null, label: 'null'},
  {margin: 0, label: 'zero'},
  {margin: -4, label: 'negative'},
  {margin: 9999, label: 'extreme-large'},
  {margin: {top: -4, right: 0, bottom: 8, left: -2}, label: 'mixed-positive-negative'},
  {margin: {top: 0, right: 9999, bottom: 0, left: 0}, label: 'extreme-right'},
];

configs.forEach(function(cfg) {
  datasets.push({
    data: values,
    datalabels: {
      clamp: true,
      edgeMargin: cfg.margin
    }
  });
});

export default {
  config: {
    type: 'bar',
    data: {
      datasets: datasets,
      labels: values
    },
    options: {
      layout: {
        padding: 0
      },
      scales: {
        x: {
          stacked: true
        },
        y: {
          stacked: true,
          min: 0,
          max: 100
        }
      },
      plugins: {
        legend: {
          display: false
        },
        datalabels: {
          backgroundColor: '#7700ff',
          borderColor: 'black',
          borderWidth: 2,
          font: {
            size: 12
          },
          padding: 4,
          offset: 4,
          align: 'end',
          anchor: 'end'
        }
      }
    }
  },
  options: {
    canvas: {
      height: 200,
      width: 896
    }
  }
};
