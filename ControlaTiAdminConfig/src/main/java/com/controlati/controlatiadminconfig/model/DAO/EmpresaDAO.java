package com.controlati.controlatiadminconfig.model.DAO;

import com.controlati.controlatiadminconfig.model.Empresa;
import jakarta.persistence.EntityManager;

public class EmpresaDAO {

    private EntityManager entityManager;

    public EmpresaDAO(EntityManager entityManager){
        this.entityManager = entityManager;
    }

    public Empresa buscarPorId(Long id){
        return entityManager.find(Empresa.class, id);
    }

    // ALTERADO: Removemos a gestão de transação. O Controller fará isso.
    // Usaremos persist/merge diretamente no Controller, onde a transação está ativa.
    public void salvar(Empresa empresa){
        entityManager.persist(empresa);
    }
}