const name = "jingo"
const isl= 65
const pst = 55
const eng = 67
const math = 89
const phy = 80
const chem = 75
const bio = 64
const total = 650
const obtained = isl + pst + eng + math + phy + chem + bio;
const percentage = obtained / total * 100;

document.write (`<table border = "1"> <tr>
        <th>name</th>;
        <th>isl</th>;
        <th>pst</th>;
        <th>eng</th>;
        <th>math</th>;
        <th>phy</th>;
        <th>chem</th>;
        <th>bio</th>;
        <th>total</th>;
        <th>obtained</th>;
        <th>percentage</th>;
    </tr>;
    <tr>
        <td>${name}</td>;
        <td>${isl}</td>;
        <td>${pst}</td>;
        <td>${eng}</td>;
        <td>${math}</td>;
        <td>${phy}</td>;
        <td>${chem}</td>;
        <td>${bio}</td>;
        <td>${total}</td>;
        <td>${obtained}</td>;
        <td>${percentage}</td>;

    </tr> </table>`);