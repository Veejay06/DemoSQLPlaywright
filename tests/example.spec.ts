const { test, expect } = require('@playwright/test');
const { getConnection } = require('../dbConnection');  

test('Validate employee in MySQL', async () => {
    const connection = await getConnection();

    try {
        const [rows] = await connection.execute(
            'SELECT * FROM Employee WHERE emp_id = ?',
            [41]
        );
         expect(rows.length).toBe(1);
        expect(rows[0].emp_name).toBe('Max');



    } finally {
        await connection.end();
    }
});
test.only('Retrieve all employees',async()=>{

    const connection=await getConnection();
    try{
        const [rows]=await connection.execute('select * from employee order by emp_id');

        const employees=rows as any[];

        //print all employees 
        console.log('Total employees' , employees.length);
        console.table(employees);
        //assert expecting atleast one employee is returned
        expect(employees.length).toBeGreaterThanOrEqual(3);

    }
    finally{
        await connection.end();
    }
});