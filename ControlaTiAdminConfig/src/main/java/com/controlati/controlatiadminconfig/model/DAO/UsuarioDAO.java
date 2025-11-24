package com.controlati.controlatiadminconfig.model.DAO;

import com.controlati.controlatiadminconfig.model.Usuario;
import jakarta.persistence.EntityManager;

public class UsuarioDAO {

    private EntityManager entityManager;

    public UsuarioDAO(EntityManager entityManager){
        this.entityManager = entityManager;
    }

    // ALTERADO: Removemos a gestão de transação. O Controller fará isso.
    public void salvar(Usuario usuario){
        entityManager.persist(usuario);
    }
}