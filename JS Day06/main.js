function Employee(name, position, office, age, startDate) {
  this.name = name;
  this.position = position;
  this.office = office;
  this.age = age;
  this.startDate = startDate;
}

const employees = [
  new Employee('Airi Satou', 'Accountant', 'Tokyo', 33, '2008/11/28'),
  new Employee(
    'Angelica Ramos',
    'Chief Executive Officer (CEO)',
    'London',
    47,
    '2009/10/09'
  ),
  new Employee(
    'Ashton Cox',
    'Junior Technical Author',
    'San Francisco',
    66,
    '2009/01/12'
  ),
  new Employee(
    'Bradley Greer',
    'Software Engineer',
    'London',
    41,
    '2012/10/13'
  ),
  new Employee(
    'Brenden Wagner',
    'Software Engineer',
    'San Francisco',
    28,
    '2011/06/07'
  ),
  new Employee(
    'Brielle Williamson',
    'Integration Specialist',
    'New York',
    61,
    '2012/12/02'
  ),
  new Employee('Bruno Nash', 'Software Engineer', 'London', 38, '2011/05/03'),
  new Employee(
    'Caesar Vance',
    'Pre-Sales Support',
    'New York',
    21,
    '2011/12/12'
  ),
  new Employee('Cara Stevens', 'Sales Assistant', 'New York', 46, '2011/12/06'),
  new Employee(
    'Cedric Kelly',
    'Senior Javascript Developer',
    'Edinburgh',
    22,
    '2012/03/29'
  ),
];

const tbody = document.querySelector('#employeeTable tbody');
let currentSort = { key: null, order: 'asc' };

function fillTable(data) {
  let cartona = '';
  for (let i = 0; i < data.length; i++) {
    cartona += `<tr>
      <td>${data[i].name}</td>
      <td>${data[i].position}</td>
      <td>${data[i].office}</td>
      <td>${data[i].age}</td>
      <td>${data[i].startDate}</td>
    </tr>`;
  }

  console.log(cartona);
  tbody.innerHTML = cartona;
}

function sortTable(key) {
  var ths = document.querySelectorAll('th');



  for (var i = 0; i < ths.length; i++) {
    ths[i].classList.remove('asc');
    ths[i].classList.remove('desc');
  }

  if (currentSort.key === key) {
    if (currentSort.order === 'asc') {
      currentSort.order = 'desc';
    } else {
      currentSort.order = 'asc';
    }
  } else {
    currentSort.key = key;
    currentSort.order = 'asc';
  }

  employees.sort(function (a, b) {
    var valA = a[key];
    var valB = b[key];


    if (!isNaN(valA) && !isNaN(valB)) {
      if (currentSort.order === 'asc') {
        return valA - valB;
      } else {
        return valB - valA;
      }
    }

    else if (key === 'startDate') {
      valA = new Date(valA);
      valB = new Date(valB);

      if (currentSort.order === 'asc') {
        return valA - valB;
      } else {
        return valB - valA;
      }
    }

    else if (currentSort.order === 'asc') {
      return String(valA).localeCompare(String(valB));
    } else {
      return String(valB).localeCompare(String(valA));
    }
  });

  var th = document.querySelector('th[data-key="' + key + '"]');
  th.classList.add(currentSort.order);

  fillTable(employees);
}

var ths = document.querySelectorAll('th');
for (var i = 0; i < ths.length; i++) {
  ths[i].addEventListener('click', function () {
    sortTable(this.dataset.key);
  });
}

fillTable(employees);
