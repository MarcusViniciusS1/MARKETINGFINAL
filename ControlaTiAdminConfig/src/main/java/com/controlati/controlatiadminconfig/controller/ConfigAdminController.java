package com.controlati.controlatiadminconfig.controller;

import com.controlati.controlatiadminconfig.Utils.JPAUtils;
import com.controlati.controlatiadminconfig.model.Usuario;
import com.controlati.controlatiadminconfig.model.Empresa;
import com.controlati.controlatiadminconfig.model.DAO.UsuarioDAO;
import com.controlati.controlatiadminconfig.model.DAO.EmpresaDAO;
import jakarta.persistence.EntityManager;
import javafx.event.ActionEvent;
import javafx.fxml.FXML;
import javafx.fxml.FXMLLoader;
import javafx.scene.Node;
import javafx.scene.Scene;
import javafx.scene.control.Alert;
import javafx.scene.control.PasswordField;
import javafx.scene.control.TextField;
import javafx.stage.Stage;

import java.time.LocalDateTime;
import java.io.IOException;

public class ConfigAdminController {

    // Mapeia os campos do configadmin-view.fxml
    @FXML private TextField txtNome;
    @FXML private TextField txtCpf;
    @FXML private TextField txtEmail;
    @FXML private PasswordField txtSenha;

    /**
     * Este método salva o primeiro usuário Administrador no banco de dados.
     */
    @FXML
    public void salvarAdministrador(ActionEvent event) {
        String nome = txtNome.getText();
        String cpf = txtCpf.getText();
        String email = txtEmail.getText();
        String senha = txtSenha.getText();

        final Long EMPRESA_ID_ADMIN = 1L;
        final String EMPRESA_NOME_ADMIN = "Marcus@Company";

        // Validação simples
        if (nome == null || nome.trim().isEmpty() ||
                cpf == null || cpf.trim().isEmpty() ||
                email == null || email.trim().isEmpty() ||
                senha == null || senha.trim().isEmpty()) {

            showAlert(Alert.AlertType.ERROR, "Erro de Validação", "Todos os campos são obrigatórios!");
            return;
        }

        EntityManager entityManager = null;
        try {
            // 1. Obter o EntityManager
            entityManager = JPAUtils.getEntityManager();

            // INICIA UMA ÚNICA TRANSAÇÃO
            entityManager.getTransaction().begin();

            // 2. Busca a empresa
            Empresa empresaAdmin = entityManager.find(Empresa.class, EMPRESA_ID_ADMIN);

            boolean empresaCriada = false;

            // 3. Se a empresa NÃO existe, criamos e persistimos.
            if (empresaAdmin == null) {
                empresaAdmin = new Empresa(EMPRESA_ID_ADMIN, EMPRESA_NOME_ADMIN);
                entityManager.persist(empresaAdmin);
                empresaCriada = true;
                // NOTA: Após o persist, a entidade está Managed.
            } else {
                // SE JÁ EXISTE: Usamos merge para garantir que o objeto seja o gerenciado.
                // Isso é crucial para evitar o erro 'detached entity passed to persist'
                empresaAdmin = entityManager.merge(empresaAdmin);
            }

            // 4. Criar e salvar o USUÁRIO ADMIN
            Usuario admin = new Usuario();
            admin.setNome(nome);
            admin.setCPF(cpf);
            admin.setEmail(email);
            admin.setSenha(senha);
            admin.setRole("ADMIN");
            admin.setDataCadastro(LocalDateTime.now());
            admin.setEmpresaId(EMPRESA_ID_ADMIN);

            // Persiste o usuário na mesma transação
            entityManager.persist(admin);

            // 5. Commit Finaliza a transação
            entityManager.getTransaction().commit();

            // Mensagens de sucesso
            if(empresaCriada) {
                showAlert(Alert.AlertType.INFORMATION, "Sucesso", "Empresa Master e Administrador '" + nome + "' criados com sucesso!");
            } else {
                showAlert(Alert.AlertType.INFORMATION, "Sucesso", "Administrador '" + nome + "' criado com sucesso!");
            }

            txtNome.clear();
            txtCpf.clear();
            txtEmail.clear();
            txtSenha.clear();

        } catch (Exception e) {
            // Se houver erro, tenta dar rollback se a transação estiver ativa
            if (entityManager != null && entityManager.getTransaction().isActive()) {
                entityManager.getTransaction().rollback();
            }
            e.printStackTrace();
            // Mostra o erro detalhado
            String details = e.getCause() != null ? e.getCause().getMessage() : e.getMessage();
            showAlert(Alert.AlertType.ERROR, "Erro ao Salvar", details);
        } finally {
            if (entityManager != null) {
                entityManager.close();
            }
        }
    }

    /**
     * Método para voltar ao menu principal.
     */
    @FXML
    public void voltar(ActionEvent event) throws Exception {
        abrirJanela(event, "/com/controlati/controlatiadminconfig/menu-view.fxml");
    }

    // Método auxiliar para evitar repetição de código
    private void abrirJanela(ActionEvent event, String fxmlPath) throws IOException {
        FXMLLoader loader = new FXMLLoader(getClass().getResource(fxmlPath));
        Scene scene = new Scene(loader.load());
        Stage stage = (Stage) ((Node) event.getSource()).getScene().getWindow();
        stage.setScene(scene);
    }

    /**
     * Método auxiliar para mostrar alertas.
     */
    private void showAlert(Alert.AlertType alertType, String title, String message) {
        Alert alert = new Alert(alertType);
        alert.setTitle(title);
        alert.setHeaderText(null);
        alert.setContentText(message);
        alert.showAndWait();
    }
}