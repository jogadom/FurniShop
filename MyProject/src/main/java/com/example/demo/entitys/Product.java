package com.example.demo.entitys;

import java.util.ArrayList;
import java.util.List;

import com.fasterxml.jackson.annotation.JsonIgnore;

import jakarta.persistence.Entity;
import jakarta.persistence.FetchType;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.OneToMany;

@Entity
public class Product {
	
	@Id
	@GeneratedValue(strategy = GenerationType.AUTO)
	private Integer id;
	private String title;
	private String category;
	private String imgUrl;
	private Double price;
	private Integer quentity;
	private Boolean avail;
	private String color;
	
	
	@JsonIgnore
	@OneToMany(mappedBy="product",fetch=FetchType.LAZY)
	private List<Cart> cartItems= new ArrayList<>();


	public Product() {
		super();
		// TODO Auto-generated constructor stub
	}


	public Product(Integer id, String title, String category, String imgUrl, Double price, Integer quentity,
			Boolean avail, String color, List<Cart> cartItems) {
		super();
		this.id = id;
		this.title = title;
		this.category = category;
		this.imgUrl = imgUrl;
		this.price = price;
		this.quentity = quentity;
		this.avail = avail;
		this.color = color;
		this.cartItems = cartItems;
	}


	public Integer getId() {
		return id;
	}


	public void setId(Integer id) {
		this.id = id;
	}


	public String getTitle() {
		return title;
	}


	public void setTitle(String title) {
		this.title = title;
	}


	public String getCategory() {
		return category;
	}


	public void setCategory(String category) {
		this.category = category;
	}


	public String getImgUrl() {
		return imgUrl;
	}


	public void setImgUrl(String imgUrl) {
		this.imgUrl = imgUrl;
	}


	public Double getPrice() {
		return price;
	}


	public void setPrice(Double price) {
		this.price = price;
	}


	public Integer getQuentity() {
		return quentity;
	}


	public void setQuentity(Integer quentity) {
		this.quentity = quentity;
	}


	public Boolean getAvail() {
		return avail;
	}


	public void setAvail(Boolean avail) {
		this.avail = avail;
	}


	public String getColor() {
		return color;
	}


	public void setColor(String color) {
		this.color = color;
	}


	public List<Cart> getCartItems() {
		return cartItems;
	}


	public void setCartItems(List<Cart> cartItems) {
		this.cartItems = cartItems;
	}


	@Override
	public String toString() {
		return "Product [id=" + id + ", title=" + title + ", category=" + category + ", imgUrl=" + imgUrl + ", price="
				+ price + ", quentity=" + quentity + ", avail=" + avail + ", color=" + color + ", cartItems="
				+ cartItems + "]";
	}
	
	

}
