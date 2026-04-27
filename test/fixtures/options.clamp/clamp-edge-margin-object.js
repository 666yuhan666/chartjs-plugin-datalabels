var datasets = [];
var values = [95, 50, 10];

var margins = [
  {top: 0, right: 0, bottom: 0, left: 0},
  {top: 8, right: 4, bottom: 8, left: 4},
  {top: 12, right: 12, bottom: 12, left: 12}
];

margins.forEach(function(margin) {
  datasets.push({
    data: values,
    datalabels: {
      clamp: true,
      edgeMargin: margin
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
          backgroundColor: '#ff7700',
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
      width: 384
    }
  }
};
