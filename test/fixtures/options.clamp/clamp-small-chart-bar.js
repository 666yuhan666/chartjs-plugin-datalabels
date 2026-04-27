var datasets = [];
var values = [95, 50, 5];

['start', 'center', 'end'].forEach(function(anchor) {
  [false, true].forEach(function(clamp) {
    datasets.push({
      data: values,
      datalabels: {
        anchor: anchor,
        clamp: clamp
      }
    });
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
          align: 'end'
        }
      }
    }
  },
  options: {
    canvas: {
      height: 200,
      width: 400
    }
  }
};
