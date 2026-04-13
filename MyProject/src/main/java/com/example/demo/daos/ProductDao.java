package com.example.demo.daos;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.data.jpa.repository.Modifying;
import org.springframework.stereotype.Service;

import com.example.demo.entitys.Cart;
import com.example.demo.entitys.Product;
import com.example.demo.entitys.User;
import com.example.demo.repos.Cartrepo;
import com.example.demo.repos.ProductRepo;
import com.example.demo.repos.Userrepo;
import com.example.demo.services.ProductSer;

import jakarta.transaction.Transactional;

@Service
public class ProductDao implements ProductSer{

	@Autowired
	private ProductRepo prepo;
	
	@Autowired
	private Userrepo urepo;
	
	@Autowired
	private Cartrepo crepo;
	@Override
	public String saveProduct(Product p) {
		prepo.save(p);
		
		return "product Saved";
	}
	@Override
	public Iterable<Product> getAll() {
		
		return prepo.findByAvailTrue();
	}
	@Override
	public Product editP(Integer id, Product p) {
	    // Find the existing product
	    Product p1 = prepo.findById(id).orElse(null);
	    
	    if (p1 != null) {
	        p1.setTitle(p.getTitle());
	        p1.setCategory(p.getCategory());
	        p1.setImgUrl(p.getImgUrl());
	        p1.setPrice(p.getPrice());
	        p1.setQuentity(p.getQuentity()); // Matches your Entity spelling
	        p1.setAvail(p.getAvail());
	        p1.setColor(p.getColor());
	        
	        // CRITICAL: You must save the changes to the database!
	        return prepo.save(p1); 
	    }
	    return null;
	}
	@Override
	public void deleteP(Integer id) {
		prepo.deleteById(id);	
	}
	@Override
	public Product getByid(Integer id) {
		
		return prepo.findById(id).get();
	}
	@Override
	public void addCart(Integer uid, Integer pid) {
		User user=urepo.findById(uid).orElseThrow();
		Product product=prepo.findById(pid).orElseThrow();
		
		Cart cartItem=crepo.findByUserIdAndProduct_Id(uid,pid);
		
		if(cartItem !=null) {
			cartItem.setQuentity(cartItem.getQuentity()+1);
			crepo.save(cartItem);
		}else {
			Cart newCart = new Cart();
			newCart.setUser(user);
			newCart.setProduct(product);
			newCart.setQuentity(1);
			crepo.save(newCart);
		}
		
	}
	@Override
	public List<Cart> getAllc(Integer id) {
		List<Cart> li=crepo.findAllByUser_Id(id);
		return li;
	}
	@Override
	public void deleteItemId(Integer id) {
		crepo.deleteById(id);
		
	}
	@Override
	@Modifying
	@Transactional
	public void deleteCart(Integer userId) {
		
		crepo.deleteByUser_Id(userId);
		
	}
	@Override
	public Iterable<Product> getP() {
		// TODO Auto-generated method stub
		return prepo.findAll();
	}
	@Override
	public List<Product> searchByTitle(String keyword) {
		// TODO Auto-generated method stub
		return prepo.findByTitleContainingIgnoreCaseAndAvailTrue(keyword);
	}
	@Override
	public List<Product> findByCatAvail(String category) {
		// TODO Auto-generated method stub
		return prepo.findByCategoryAndAvailTrue(category);
	}
	@Override
	public void updateQty(Integer cartId, Integer qty){
	    Cart c = crepo.findById(cartId).orElse(null);

	    if(c != null){
	        c.setQuentity(qty); // keep your field name same
	        crepo.save(c);
	    }
	}

}
