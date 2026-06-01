package com.arming.emergency.controller;

import com.arming.emergency.common.Result;
import com.arming.emergency.entity.RescueTeam;
import com.arming.emergency.entity.TeamMember;
import com.arming.emergency.service.TeamService;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.*;

import java.util.Map;

@RestController
@RequestMapping("/api/team")
@RequiredArgsConstructor
public class TeamController {

    private final TeamService teamService;

    @GetMapping("/list")
    public Result<Map<String, Object>> list(
            @RequestParam(defaultValue = "1") int pageNum,
            @RequestParam(defaultValue = "10") int pageSize,
            @RequestParam(required = false) String keyword) {
        return Result.ok(teamService.page(pageNum, pageSize, keyword));
    }

    @PostMapping
    public Result<RescueTeam> create(@RequestBody RescueTeam body) {
        return Result.ok(teamService.create(body));
    }

    @PutMapping("/{id}")
    public Result<RescueTeam> update(@PathVariable Long id, @RequestBody RescueTeam body) {
        return Result.ok(teamService.update(id, body));
    }

    @DeleteMapping("/{id}")
    public Result<Void> delete(@PathVariable Long id) {
        teamService.delete(id);
        return Result.ok(null);
    }

    @PostMapping("/{id}/member")
    public Result<TeamMember> addMember(@PathVariable Long id, @RequestBody TeamMember body) {
        return Result.ok(teamService.addMember(id, body));
    }

    @PutMapping("/member/{memberId}")
    public Result<TeamMember> updateMember(@PathVariable Long memberId, @RequestBody TeamMember body) {
        return Result.ok(teamService.updateMember(memberId, body));
    }

    @DeleteMapping("/member/{memberId}")
    public Result<Void> deleteMember(@PathVariable Long memberId) {
        teamService.deleteMember(memberId);
        return Result.ok(null);
    }
}
