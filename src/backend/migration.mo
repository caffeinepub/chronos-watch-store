import Map "mo:core/Map";
import Nat "mo:core/Nat";
import List "mo:core/List";
import Order "mo:core/Order";

module {
  // New types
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

  // Old types
  type MenuItem = {
    name : Text;
    description : Text;
    price : Float;
    category : Text;
  };

  type ReservationRequest = {
    id : Text;
    name : Text;
    email : Text;
    phone : Text;
    date : Text;
    time : Text;
    guests : Nat;
    message : Text;
    status : Text;
    timestamp : Int;
  };

  type OldActor = {
    menuItems : List.List<MenuItem>;
    restaurantInfo : Map.Map<Text, Text>;
    reservations : Map.Map<Text, ReservationRequest>;
    initialMenuItems : [(Text, Text, Float, Text)];
    initialRestaurantInfo : [(Text, Text)];
  };

  type NewActor = {
    productsMapping : Map.Map<Nat, Product>;
    ordersMapping : Map.Map<Nat, Order>;
    nextOrderId : Nat;
  };

  public func run(_ : OldActor) : NewActor {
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

    let productsMapping = Map.empty<Nat, Product>();
    for (product in initialProducts.values()) {
      productsMapping.add(product.id, product);
    };

    {
      productsMapping;
      ordersMapping = Map.empty<Nat, Order>();
      nextOrderId = 1;
    };
  };
};
