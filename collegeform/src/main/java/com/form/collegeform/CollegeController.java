package com.form.collegeform;

import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Controller;
import org.springframework.ui.Model;
import org.springframework.validation.BindingResult;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.ModelAttribute;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.server.ResponseStatusException;

@Controller
public class CollegeController {

	private final CollegeRepository collegeRepository;

	public CollegeController(CollegeRepository collegeRepository) {
		this.collegeRepository = collegeRepository;
	}

	@GetMapping("/")
	public String dashboard(Model model) {
		model.addAttribute("collegeCount", collegeRepository.count());
		return "index";
	}

	@GetMapping("/register")
	public String register(Model model) {
		model.addAttribute("college", new CollegeForm());
		return "register";
	}

	@GetMapping("/colleges")
	public String colleges(Model model) {
		model.addAttribute("colleges", collegeRepository.findAll());
		return "colleges";
	}

	@PostMapping("/submit")
	public String submit(@Valid @ModelAttribute("college") CollegeForm form, BindingResult bindingResult, Model model) {
		if (bindingResult.hasErrors()) {
			return "register";
		}

		collegeRepository.save(toCollege(form));
		return "redirect:/colleges";
	}

	@GetMapping("/edit/{id}")
	public String edit(@PathVariable Integer id, Model model) {
		College college = findCollege(id);
		model.addAttribute("college", CollegeForm.from(college));
		model.addAttribute("collegeId", id);
		return "edit";
	}

	@PostMapping("/edit/{id}")
	public String update(
			@PathVariable Integer id,
			@Valid @ModelAttribute("college") CollegeForm form,
			BindingResult bindingResult,
			Model model) {
		if (bindingResult.hasErrors()) {
			model.addAttribute("collegeId", id);
			return "edit";
		}

		College college = findCollege(id);
		copyToCollege(form, college);
		collegeRepository.save(college);
		return "redirect:/colleges";
	}

	@PostMapping("/delete/{id}")
	public String delete(@PathVariable Integer id) {
		collegeRepository.delete(findCollege(id));
		return "redirect:/colleges";
	}

	private College findCollege(Integer id) {
		return collegeRepository.findById(id)
				.orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "College not found"));
	}

	private College toCollege(CollegeForm form) {
		College college = new College();
		copyToCollege(form, college);
		return college;
	}

	private void copyToCollege(CollegeForm form, College college) {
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
