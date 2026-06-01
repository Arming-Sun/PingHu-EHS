package com.arming.emergency.controller;

import com.arming.emergency.common.Result;
import com.arming.emergency.entity.EmergencyPerson;
import com.arming.emergency.service.PersonService;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.*;

import java.util.Map;

@RestController
@RequestMapping("/api/person")
@RequiredArgsConstructor
public class PersonController {

    private final PersonService personService;

    @GetMapping("/list")
    public Result<Map<String, Object>> list(
            @RequestParam(defaultValue = "1") int pageNum,
            @RequestParam(defaultValue = "10") int pageSize,
            @RequestParam(required = false) String keyword) {
        return Result.ok(personService.page(pageNum, pageSize, keyword));
    }

    @PostMapping
    public Result<EmergencyPerson> create(@RequestBody EmergencyPerson body) {
        return Result.ok(personService.create(body));
    }

    @PutMapping("/{id}")
    public Result<EmergencyPerson> update(@PathVariable Long id, @RequestBody EmergencyPerson body) {
        return Result.ok(personService.update(id, body));
    }

    @DeleteMapping("/{id}")
    public Result<Void> delete(@PathVariable Long id) {
        personService.delete(id);
        return Result.ok(null);
    }
}
