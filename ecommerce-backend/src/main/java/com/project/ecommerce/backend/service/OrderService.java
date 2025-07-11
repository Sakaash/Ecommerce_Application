package com.project.ecommerce.backend.service;

import com.project.ecommerce.backend.model.LocalUser;
import com.project.ecommerce.backend.model.WebOrder;
import com.project.ecommerce.backend.model.dao.WebOrderDAO;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class OrderService {

    private WebOrderDAO webOrderDAO;

    public OrderService(WebOrderDAO webOrderDAO) {
        this.webOrderDAO = webOrderDAO;
    }

    public List<WebOrder> getOrders(LocalUser user) {
        return webOrderDAO.findByUser(user);
    }

}
