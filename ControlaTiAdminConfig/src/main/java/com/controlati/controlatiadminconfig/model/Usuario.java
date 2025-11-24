package com.controlati.controlatiadminconfig.model;

import jakarta.persistence.*;
import java.time.LocalDateTime;

@Entity
@Table(name = "usuarios")
public class Usuario {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    private String nome;
    private String CPF;
    private String senha;
    private String email;

    // CORRIGIDO: Mapeia o campo 'role' do Java para a coluna 'perfil' no DB
    @Column(name = "perfil")
    private String role;

    @Column(name = "empresa_id")
    private Long empresaId;

    @Column(name = "data_cadastro")
    private LocalDateTime dataCadastro;

    @Column(name = "token_senha")
    private String tokenSenha;

    // Construtor vazio (obrigatório pelo JPA)
    public Usuario() {
    }

    // --- Getters e Setters ---

    public Long getId() {
        return id;
    }

    public void setId(Long id) {
        this.id = id;
    }

    public String getNome() {
        return nome;
    }

    public void setNome(String nome) {
        this.nome = nome;
    }

    public String getCPF() {
        return CPF;
    }

    public void setCPF(String CPF) {
        this.CPF = CPF;
    }

    public String getSenha() {
        return senha;
    }

    public void setSenha(String senha) {
        this.senha = senha;
    }

    public String getEmail() {
        return email;
    }

    public void setEmail(String email) {
        this.email = email;
    }

    public String getRole() {
        return role;
    }

    public void setRole(String role) {
        this.role = role;
    }

    public Long getEmpresaId() {
        return empresaId;
    }
    // CORRIGIDO: Método setEmpresaId adicionado, resolvendo o erro "cannot find symbol"
    public void setEmpresaId(Long empresaId) {
        this.empresaId = empresaId;
    }

    public LocalDateTime getDataCadastro() {
        return dataCadastro;
    }

    public void setDataCadastro(LocalDateTime dataCadastro) {
        this.dataCadastro = dataCadastro;
    }

    public String getTokenSenha() {
        return tokenSenha;
    }

    public void setTokenSenha(String tokenSenha) {
        this.tokenSenha = tokenSenha;
    }
}