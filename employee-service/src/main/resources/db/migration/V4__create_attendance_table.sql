CREATE TABLE attendance (
                            id BIGINT AUTO_INCREMENT PRIMARY KEY,
                            employee_id BIGINT NOT NULL,
                            attendance_date DATE NOT NULL,
                            check_in_time DATETIME,
                            check_out_time DATETIME,
                            status VARCHAR(50) NOT NULL
);