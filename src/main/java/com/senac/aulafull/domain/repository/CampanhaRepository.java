package com.senac.aulafull.domain.repository;

import com.senac.aulafull.domain.entities.Campanha;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface CampanhaRepository extends JpaRepository<Campanha, Long> {

    /**
     * Busca todas as campanhas que pertencem a um ID de empresa específico.
     */
    List<Campanha> findByEmpresaId(Long empresaId);
}