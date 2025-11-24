package com.senac.aulafull.application.dto;

import com.senac.aulafull.domain.entities.Campanha;

public record CampanhaResponseDto(Long id, String titulo, String tipo, String status, Long empresaId) {

    public CampanhaResponseDto(Campanha campanha){
        this(
                campanha.getId(),
                campanha.getTitulo(),
                campanha.getTipo(),
                campanha.getStatus(),
                campanha.getEmpresaId()
        );
    }
}