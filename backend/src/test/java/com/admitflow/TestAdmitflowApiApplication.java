package com.admitflow;

import org.springframework.boot.SpringApplication;

public class TestAdmitflowApiApplication {

	public static void main(String[] args) {
		SpringApplication.from(AdmitflowApiApplication::main).with(TestcontainersConfiguration.class).run(args);
	}

}
