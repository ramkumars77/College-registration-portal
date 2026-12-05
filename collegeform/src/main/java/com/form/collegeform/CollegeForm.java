package com.form.collegeform;

import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Pattern;
import jakarta.validation.constraints.Size;

public class CollegeForm {

	@NotBlank
	@Size(max = 100)
	private String collegeName;

	@NotBlank
	@Size(max = 100)
	private String collegeCode;

	@NotBlank
	@Pattern(regexp = "ENGINEERING|ARTS|MEDICAL")
	private String collegeType;

	@Size(max = 200)
	private String address;

	@Size(max = 100)
	private String city;

	@Size(max = 100)
	private String state;

	@NotBlank
	@Email
	@Size(max = 50)
	private String email;

	@NotBlank
	@Size(max = 15)
	@Pattern(regexp = "[0-9+() -]+")
	private String contactNumber;

	public static CollegeForm from(College college) {
		CollegeForm form = new CollegeForm();
		form.setCollegeName(college.getCollegeName());
		form.setCollegeCode(college.getCollegeCode());
		form.setCollegeType(college.getCollegeType());
		form.setAddress(college.getAddress());
		form.setCity(college.getCity());
		form.setState(college.getState());
		form.setEmail(college.getEmail());
		form.setContactNumber(college.getContactNumber());
		return form;
	}

	public String getCollegeName() {
		return collegeName;
	}

	public void setCollegeName(String collegeName) {
		this.collegeName = collegeName;
	}

	public String getCollegeCode() {
		return collegeCode;
	}

	public void setCollegeCode(String collegeCode) {
		this.collegeCode = collegeCode;
	}

	public String getCollegeType() {
		return collegeType;
	}

	public void setCollegeType(String collegeType) {
		this.collegeType = collegeType;
	}

	public String getAddress() {
		return address;
	}

	public void setAddress(String address) {
		this.address = address;
	}

	public String getCity() {
		return city;
	}

	public void setCity(String city) {
		this.city = city;
	}

	public String getState() {
		return state;
	}

	public void setState(String state) {
		this.state = state;
	}

	public String getEmail() {
		return email;
	}

	public void setEmail(String email) {
		this.email = email;
	}

	public String getContactNumber() {
		return contactNumber;
	}

	public void setContactNumber(String contactNumber) {
		this.contactNumber = contactNumber;
	}
}
