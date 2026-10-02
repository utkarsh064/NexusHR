CREATE TABLE performances (
                              id BIGINT NOT NULL AUTO_INCREMENT,
                              employee_id BIGINT NOT NULL,
                              review_period VARCHAR(255) NOT NULL,
                              goals VARCHAR(255) NOT NULL,
                              review_comments VARCHAR(255) NOT NULL,
                              rating INT NOT NULL,
                              feedback VARCHAR(255) NOT NULL,
                              PRIMARY KEY (id)
);