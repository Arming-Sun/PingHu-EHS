package com.arming.emergency.controller;

import com.arming.emergency.common.Result;
import com.arming.emergency.entity.DutyGroup;
import com.arming.emergency.entity.GroupMember;
import com.arming.emergency.service.DutyGroupService;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.*;

import java.util.Map;

@RestController
@RequestMapping("/api/duty-group")
@RequiredArgsConstructor
public class DutyGroupController {

    private final DutyGroupService dutyGroupService;

    @GetMapping("/list")
    public Result<Map<String, Object>> list(
            @RequestParam(defaultValue = "1") int pageNum,
            @RequestParam(defaultValue = "10") int pageSize,
            @RequestParam(required = false) String keyword) {
        return Result.ok(dutyGroupService.page(pageNum, pageSize, keyword));
    }

    @PostMapping
    public Result<DutyGroup> create(@RequestBody DutyGroup body) {
        return Result.ok(dutyGroupService.create(body));
    }

    @PutMapping("/{id}")
    public Result<DutyGroup> update(@PathVariable Long id, @RequestBody DutyGroup body) {
        return Result.ok(dutyGroupService.update(id, body));
    }

    @DeleteMapping("/{id}")
    public Result<Void> delete(@PathVariable Long id) {
        dutyGroupService.delete(id);
        return Result.ok(null);
    }

    @PostMapping("/{id}/member")
    public Result<GroupMember> addMember(@PathVariable Long id, @RequestBody GroupMember body) {
        return Result.ok(dutyGroupService.addMember(id, body));
    }

    @PutMapping("/member/{memberId}")
    public Result<GroupMember> updateMember(@PathVariable Long memberId, @RequestBody GroupMember body) {
        return Result.ok(dutyGroupService.updateMember(memberId, body));
    }

    @DeleteMapping("/member/{memberId}")
    public Result<Void> deleteMember(@PathVariable Long memberId) {
        dutyGroupService.deleteMember(memberId);
        return Result.ok(null);
    }
}
