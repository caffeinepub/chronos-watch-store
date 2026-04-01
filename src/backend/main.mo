import Map "mo:core/Map";
import Nat "mo:core/Nat";
import Time "mo:core/Time";
import Runtime "mo:core/Runtime";
import Array "mo:core/Array";
import Migration "migration";
import Order "mo:core/Order";

(with migration = Migration.run)
actor {
  // Types
  type WatchCategory = {
    #classic;
    #sport;
    #luxury;
    #limitedEdition;
  };

  type Product = {
    id : Nat;
    name : Text;
    description : Text;
    price : Float;
    category : WatchCategory;
    stock : Nat;
  };

  module Product {
    public func compare(a : Product, b : Product) : Order.Order {
      Nat.compare(a.id, b.id);
    };
  };

  type OrderStatus = {
    #pending;
    #processing;
    #shipped;
    #delivered;
    #cancelled;
  };

  type OrderItem = {
    productId : Nat;
    quantity : Nat;
  };

  type Order = {
    id : Nat;
    customerName : Text;
    email : Text;
    address : Text;
    items : [OrderItem];
    status : OrderStatus;
    timestamp : Int;
  };

  // Persistent storage
  let productsMapping = Map.empty<Nat, Product>();
  let ordersMapping = Map.empty<Nat, Order>();
  var nextOrderId = 1;

  // Initialization function for pre-populating products
  system func preupgrade() {};
  system func postupgrade() {
    let initialProducts = [
      {
        id = 1;
        name = "Classic Gold";
        description = "Timeless elegance in 18k gold.";
        price = 2400.0;
        category = #classic;
        stock = 10;
      },
      {
        id = 2;
        name = "Sport Chrono";
        description = "High-performance chronograph for athletes.";
        price = 890.0;
        category = #sport;
        stock = 15;
      },
      {
        id = 3;
        name = "Modern Silver";
        description = "Sleek stainless-steel design.";
        price = 1200.0;
        category = #classic;
        stock = 12;
      },
      {
        id = 4;
        name = "Limited Tourbillon";
        description = "Exclusive tourbillon movement. Limited to 50 pieces.";
        price = 18500.0;
        category = #limitedEdition;
        stock = 3;
      },
    ];

    productsMapping.clear();
    ordersMapping.clear();
    for (product in initialProducts.values()) {
      productsMapping.add(product.id, product);
    };
    nextOrderId := 1;
  };

  // Public query functions
  public query ({ caller }) func getAllProducts() : async [Product] {
    productsMapping.values().toArray().sort();
  };

  public query ({ caller }) func getProductsByCategory(category : WatchCategory) : async [Product] {
    productsMapping.values().toArray().filter(func(product) { product.category == category });
  };

  public query ({ caller }) func checkOrderStatus(orderId : Nat) : async OrderStatus {
    switch (ordersMapping.get(orderId)) {
      case (null) { Runtime.trap("No order found for given id") };
      case (?order) { order.status };
    };
  };

  // Place a new order
  public shared ({ caller }) func placeOrder(
    customerName : Text,
    email : Text,
    address : Text,
    items : [OrderItem]
  ) : async Nat {
    let orderId = nextOrderId;
    nextOrderId += 1;

    let newOrder : Order = {
      id = orderId;
      customerName;
      email;
      address;
      items;
      status = #pending;
      timestamp = Time.now();
    };
    ordersMapping.add(orderId, newOrder);
    orderId;
  };
};
