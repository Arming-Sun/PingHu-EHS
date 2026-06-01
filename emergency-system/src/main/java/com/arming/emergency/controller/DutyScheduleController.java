package com.arming.emergency.controller;

import com.arming.emergency.common.Result;
import com.arming.emergency.dto.CheckinRequest;
import com.arming.emergency.dto.GenerateScheduleRequest;
import com.arming.emergency.entity.DutyCheckin;
import com.arming.emergency.entity.DutySchedule;
import com.arming.emergency.service.DutyScheduleService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.format.annotation.DateTimeFormat;
import org.springframework.web.bind.annotation.*;

import java.time.LocalDate;
import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/duty-schedule")
@RequiredArgsConstructor
public class DutyScheduleController {

    private final DutyScheduleService dutyScheduleService;

    @GetMapping("/list")
    public Result<Map<String, Object>> list(
            @RequestParam(defaultValue = "1") int pageNum,
            @RequestParam(defaultValue = "10") int pageSize,
            @RequestParam(required = false) @DateTimeFormat(iso = DateTimeFormat.ISO.DATE) LocalDate dutyDate,
            @RequestParam(required = false) String status) {
        return Result.ok(dutyScheduleService.page(pageNum, pageSize, dutyDate, status));
    }

    @PostMapping("/generate")
    public Result<List<DutySchedule>> generate(@Valid @RequestBody GenerateScheduleRequest req) {
        return Result.ok(dutyScheduleService.generate(req.getStartDate(), req.getEndDate(), req.getGroupIds()));
    }

    @GetMapping("/checkin")
    public Result<Map<String, Object>> checkinStatus(@RequestParam Long scheduleId) {
        return Result.ok(dutyScheduleService.checkinStatus(scheduleId));
    }

    @PostMapping("/checkin")
    public Result<DutyCheckin> checkin(@RequestParam Long scheduleId, @Valid @RequestBody CheckinRequest req) {
        return Result.ok(dutyScheduleService.checkin(scheduleId, req.getPersonId(), req.getPersonName()));
    }
}
