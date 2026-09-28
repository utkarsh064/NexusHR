CREATE TABLE leaves (
                        id BIGINT AUTO_INCREMENT PRIMARY KEY,
                        employee_id BIGINT NOT NULL,
                        start_date DATE NOT NULL,
                        end_date DATE NOT NULL,
                        reason VARCHAR(500) NOT NULL,
                        status VARCHAR(50) NOT NULL
);