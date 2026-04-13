package com.example.demo.controllers;

import java.util.HashMap;
import java.util.List;
import java.util.Map;

import org.json.JSONObject;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import com.example.demo.entitys.Cart;
import com.example.demo.entitys.Product;
import com.example.demo.entitys.Total;
import com.example.demo.helpers.HelperC;
import com.example.demo.services.ProductSer;
import com.razorpay.Order;
import com.razorpay.RazorpayClient;

@RestController
@CrossOrigin(origins = "http://localhost:3000")
@RequestMapping("/product")
public class ProductController {
	
	@Autowired
	private ProductSer pser;
	
	@PostMapping("/savep")
	public ResponseEntity<?> saveProduct(@RequestBody Product p){
		String res=pser.saveProduct(p);
		HelperC h =new HelperC();
		h.setData(p);
		h.setMessage("Product Saved");
		
		return new ResponseEntity<>(h,HttpStatus.OK);
	}
	@GetMapping("/getP")
	public ResponseEntity<?> getP(){
		Iterable<Product> li=pser.getP();
		HelperC h=new HelperC();
		h.setData(li);
		h.setMessage("All Product");
		return new ResponseEntity<>(h,HttpStatus.OK);	
	}
	@GetMapping("/getAll")
	public ResponseEntity<?> getProduct(){
		Iterable<Product> li=pser.getAll();
		HelperC h=new HelperC();
		h.setData(li);
		h.setMessage("Available Product");
		return new ResponseEntity<>(h,HttpStatus.OK);	
	}

	@PutMapping("/editPro/{id}")
	public ResponseEntity<?> editProduct(@PathVariable Integer id,@RequestBody Product p){
		Product p1=pser.editP(id,p);
		HelperC h=new HelperC();
		 if (p1 == null) {
		        h.setMessage("Product not found");
		        h.setData(null);
		        return new ResponseEntity<>(h, HttpStatus.NOT_FOUND);
		    }
		    h.setMessage("updated Product");
		    h.setData(p);
		    return new ResponseEntity<>(h, HttpStatus.OK);
	}

	@DeleteMapping("/delete/{id}")
	public String deleteP(@PathVariable Integer id) {
		pser.deleteP(id);
		return "Product Dleted";
	}
	
	@GetMapping("/getById/{id}")
	public Product getProById(@PathVariable Integer id) {
		Product p=pser.getByid(id);
		return p;
	}
	
	@PostMapping("/addtocart")
	public ResponseEntity<?> addToCart(@RequestParam Integer uid
			,@RequestParam Integer pid){
		pser.addCart(uid,pid);
		return ResponseEntity.ok("Product Added To Cart");
	}
	
	@GetMapping("/showCart")
	public List<Cart> getData(@RequestParam Integer id){
		List<Cart> li=pser.getAllc(id);
		return li;
	}
	
	@PostMapping("/create-order")
	public ResponseEntity<Map<String,Object>> createOrder
	(@RequestBody Total total){
		System.out.println(total.getTotal());
		try {
			RazorpayClient razorpayClient=new RazorpayClient
					("rzp_test_SNuiIgaYhV8DPV"+"","epbdoslm1ltVzj1frfRo5oek"
							);
			
			JSONObject orderRequest = new JSONObject();
			int amount=(int) (total.getTotal()*100);
			orderRequest.put("amount", amount);
			orderRequest.put("currency", "INR");
			orderRequest.put("receipt", "txn_123456");
			orderRequest.put("payment_capture", 1);
			
			Order order= razorpayClient.orders.create(orderRequest);
			
			Map<String, Object> response=new HashMap<>();
			response.put("id", order.get("id"));
			response.put("amount", order.get("amount"));
			response.put("currency", order.get("currency"));
			
			return ResponseEntity.ok(response);
		}catch(Exception e) {
			e.printStackTrace();
			return ResponseEntity.status(500).body(Map.of("error","Order creation Faild"));
		}
	}
	
	@DeleteMapping("/deleteItem/{id}")
	public Map<String,String> deleteItem(@PathVariable Integer id){
		pser.deleteItemId(id);
		return Map.of("Message","Item Removed");
	}
	
	@DeleteMapping("/deleteCart/{userId}")
	public ResponseEntity<String> deleteCart(@PathVariable Integer userId) {
	    pser.deleteCart(userId);
	    return ResponseEntity.ok("Cart Cleared");
	}

	@GetMapping("/searchBTitle")
	public ResponseEntity<?> findByTitleA(@RequestParam String keyword){
		List<Product> li = pser.searchByTitle(keyword);
		HelperC h = new HelperC();
		  if (li == null || li.isEmpty()) {
		        h.setMessage("No available products found");
		        h.setData(li);
		        return new ResponseEntity<>(h, HttpStatus.OK);
		    }

		    h.setMessage("Available Products");
		    h.setData(li);
		    return new ResponseEntity<>(h, HttpStatus.OK);
	}
	
	@GetMapping("/availBCat")
	public ResponseEntity<?> findByCategoryA(@RequestParam String category){
		List<Product> li = pser.findByCatAvail(category);
		HelperC h = new HelperC();
		  if (li == null || li.isEmpty()) {
		        h.setMessage("No available products found");
		        h.setData(li);
		        return new ResponseEntity<>(h, HttpStatus.OK);
		    }

		    h.setMessage("Available Products");
		    h.setData(li);
		    return new ResponseEntity<>(h, HttpStatus.OK);
	}
	
	@PutMapping("/updateQty/{cartId}")
	public ResponseEntity<String> updateQty(
	        @PathVariable Integer cartId,
	        @RequestParam Integer qty){

	    pser.updateQty(cartId, qty);
	    return ResponseEntity.ok("Quantity Updated");
	}
}
