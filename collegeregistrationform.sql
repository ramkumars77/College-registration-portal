create database collegedb;
use collegedb;
create table form (
    college_name varchar(100) not null,
    college_code varchar(100) not null,
    college_type varchar(50),
    address varchar(200),
    city varchar(100),
    state varchar(100),
    email varchar(50)  not null,
    contact_number int
);
ALTER TABLE form MODIFY contact_number VARCHAR(15);
ALTER TABLE form ADD COLUMN id INT AUTO_INCREMENT PRIMARY KEY FIRST;
select * from form;