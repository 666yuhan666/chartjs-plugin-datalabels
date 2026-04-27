var datasets = [];
var values = [95, 50, 10];

[0, 4, 8, 12].forEach(function(margin) {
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
          backgroundColor: '#00ff77',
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
      width: 512
    }
  }
};
