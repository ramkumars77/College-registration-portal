package com.form.collegeform;

import java.util.List;

import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.server.ResponseStatusException;

@RestController
@RequestMapping("/api/colleges")
@CrossOrigin(origins = { "http://localhost:5173", "http://127.0.0.1:5173" })
public class CollegeApiController {

	private final CollegeRepository collegeRepository;

	public CollegeApiController(CollegeRepository collegeRepository) {
		this.collegeRepository = collegeRepository;
	}

	@GetMapping
	public List<College> getAll() {
		return collegeRepository.findAll();
	}

	@PostMapping
	public College create(@Valid @RequestBody CollegeForm form) {
		College college = new College();
		copyForm(form, college);
		return collegeRepository.save(college);
	}

	@PutMapping("/{id}")
	public College update(@PathVariable Integer id, @Valid @RequestBody CollegeForm form) {
		College college = findCollege(id);
		copyForm(form, college);
		return collegeRepository.save(college);
	}

	@DeleteMapping("/{id}")
	public void delete(@PathVariable Integer id) {
		collegeRepository.delete(findCollege(id));
	}

	private College findCollege(Integer id) {
		return collegeRepository.findById(id)
				.orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "College not found"));
	}

	private void copyForm(CollegeForm form, College college) {
		college.setCollegeName(form.getCollegeName());
		college.setCollegeCode(form.getCollegeCode());
		college.setCollegeType(form.getCollegeType());
		college.setAddress(form.getAddress());
		college.setCity(form.getCity());
		college.setState(form.getState());
		college.setEmail(form.getEmail());
		college.setContactNumber(form.getContactNumber());
	}
}
