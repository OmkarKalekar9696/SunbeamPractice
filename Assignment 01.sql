SHOW DATABASES;
USE mern_web_db;
CREATE TABLE departments (department_id INT PRIMARY KEY AUTO_INCREMENT, department_name VARCHAR(50) UNIQUE NOT NULL,location VARCHAR(50) NOT NULL);
SHOW TABLES;
CREATE TABLE users (id INT PRIMARY KEY AUTO_INCREMENT,first_name VARCHAR(50) NOT NULL,last_name VARCHAR(50) NOT NULL,email VARCHAR(100) UNIQUE NOT NULL,
                    phone VARCHAR(15) UNIQUE,city VARCHAR(50) NOT NULL,role ENUM('ADMIN', 'STAFF') DEFAULT 'STAFF',
                    is_active BOOLEAN DEFAULT TRUE,department_id INT ,FOREIGN KEY(department_id) REFERENCES departments(department_id),
                    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP);

SHOW TABLES;

INSERT INTO departments VALUES(1, 'IT', 'Pune');
INSERT INTO departments VALUES(2 ,'HR' ,'Mumbai');
INSERT INTO departments VALUES(3 ,'Finance' ,'Nashik');
INSERT INTO departments VALUES(4 ,'Marketing' ,'Nagpur');
INSERT INTO departments VALUES(5 ,'Sales' ,'Kolhapur');

SELECT * FROM departments;

INSERT INTO users (first_name,last_name,email,phone,city,role, department_id) VALUES('Rahul' ,'Patil', 'rahul@example.com', 9000000001, 'Pune', 'ADMIN', 1);
INSERT INTO users (first_name,last_name,email,phone,city,role, department_id) VALUES('Priya' ,'Sharma' ,'priya@example.com' ,9000000002 ,'Mumbai' ,'STAFF' ,2);
INSERT INTO users (first_name,last_name,email,phone,city,role, department_id)  VALUES('Amit' ,'Deshmukh' ,'amit@example.com' ,9000000003 ,'Pune' ,'STAFF' ,1);
INSERT INTO users (first_name,last_name,email,phone,city,role, department_id) VALUES('Sneha' ,'Joshi', 'sneha@example.com ',9000000004 ,'Nashik', 'STAFF' ,3);
INSERT INTO users (first_name,last_name,email,phone,city,role, department_id) VALUES('Rohan' ,'Shinde' ,'rohan@example.com' ,9000000005 ,'Mumbai' ,'ADMIN' ,2);
INSERT INTO users (first_name,last_name,email,phone,city,role, department_id) VALUES('Neha' ,'Pawar' ,'neha@example.com' ,9000000006 ,'Pune' ,'STAFF' ,1);
INSERT INTO users (first_name,last_name,email,phone,city,role, department_id) VALUES('Akash' ,'Kadam' ,'akash@example.com' ,9000000007 ,'Nagpur', 'STAFF' ,4);
INSERT INTO users (first_name,last_name,email,phone,city,role, department_id) VALUES('Pooja' ,'Jadhav ','pooja@example.com' ,9000000008 ,'Kolhapur', 'STAFF' ,5);
INSERT INTO users (first_name,last_name,email,phone,city,role, department_id) VALUES('Aditya' ,'More' ,'aditya@example.com' ,9000000009 ,'Pune' ,'STAFF' ,1);

SELECT * FROM users;

SELECT first_name,last_name,email,phone FROM users;

SELECT * FROM users WHERE city='Pune';

SELECT * FROM users WHERE role='STAFF' AND city='Pune';

SELECT * FROM users WHERE city IN('Mumbai','Nashik');

SELECT * FROM users ORDER BY first_name;

SELECT * FROM users ORDER BY department_id DESC LIMIT 5;

SELECT u.first_name,u.last_name,d.department_name FROM users u INNER JOIN departments d ON u.department_id= d.department_id;

SELECT u.first_name,u.last_name,u.email FROM users u INNER JOIN departments d ON u.department_id=d.department_id WHERE d.department_name='IT';

SELECT u.first_name,u.last_name,d.location FROM users u INNER JOIN departments d ON u.department_id=d.department_id WHERE d.location='Mumbai';

SELECT u.first_name,u.last_name, d.department_name FROM users u INNER JOIN departments d ON u.department_id=d.department_id WHERE u.role='ADMIN';

SELECT u.first_name,u.last_name,u.city, d.department_name from users u INNER JOIN departments d ON u.department_id= d.department_id WHERE u.city='Pune';

SELECT u.*,d.department_name FROM users u INNER JOIN departments d ON u.department_id=d.department_id ORDER BY d.department_name ASC;





