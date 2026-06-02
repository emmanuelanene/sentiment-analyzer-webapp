package com.sentiment_analyzer.Sentiment.Analyzer.role.services;

import com.sentiment_analyzer.Sentiment.Analyzer.response.Response;
import com.sentiment_analyzer.Sentiment.Analyzer.role.dtos.RoleDTO;

import java.util.List;

public interface RoleService {
    Response<RoleDTO> createRole(RoleDTO roleDTO);

    Response<RoleDTO> updateRole(RoleDTO roleDTO);

    Response<List<RoleDTO>> getAllRoles();

    Response<?> deleteRole(Long id);
}
