app.controller("ProductController", ["$scope", "$routeParams", "$location", "$window",
  function($scope, $routeParams, $location, $window) {

  // --- Sample Product Data ---
  $scope.products = [
    { id:1, name: "Laptop Pro 14", category: "Electronics", price: 85000, popularity: 95, created: "2025-05-01", image: "assets/images/laptop.png", description: "14-inch laptop with powerful specs." },
    { id:2, name: "Smartphone X", category: "Electronics", price: 45000, popularity: 90, created: "2025-06-15", image: "assets/images/phone.png", description: "Sleek smartphone with excellent camera." },
    { id:3, name: "Running Shoes", category: "Fashion", price: 3500, popularity: 70, created: "2024-11-10", image: "assets/images/shoes.png", description: "Comfortable running shoes." },
    { id:4, name: "Coffee Maker", category: "Home", price: 5500, popularity: 60, created: "2023-08-20", image: "assets/images/coffee.png", description: "Brew café-style coffee at home." },
    { id:5, name: "Wireless Headphones", category: "Electronics", price: 12000, popularity: 88, created: "2025-01-05", image: "assets/images/headphones.png", description: "Noise-cancelling wireless headphones." },
    { id:6, name: "Denim Jacket", category: "Fashion", price: 4200, popularity: 50, created: "2024-02-14", image: "assets/images/jacket.png", description: "Classic denim jacket." }
  ];

  // --- Derived data ---
  $scope.categories = ["All"].concat([...new Set($scope.products.map(p => p.category))]);
  $scope.searchText = "";
  $scope.selectedCategory = "All";
  $scope.sortOption = "";
  $scope.minPrice = Math.min(...$scope.products.map(p=>p.price));
  $scope.maxPrice = Math.max(...$scope.products.map(p=>p.price));
  $scope.priceRange = { min: $scope.minPrice, max: $scope.maxPrice };

  // --- LocalStorage: Cart & Wishlist ---
  const CART_KEY = "pc_cart_v1";
  const WISH_KEY = "pc_wish_v1";

  $scope.cart = JSON.parse($window.localStorage.getItem(CART_KEY) || "[]");
  $scope.wishlist = JSON.parse($window.localStorage.getItem(WISH_KEY) || "[]");

  $scope.saveCart = function(){ $window.localStorage.setItem(CART_KEY, JSON.stringify($scope.cart)); };
  $scope.saveWish = function(){ $window.localStorage.setItem(WISH_KEY, JSON.stringify($scope.wishlist)); };

  // --- Filters & Helpers ---
  $scope.categoryFilter = function(product) {
    if (!$scope.selectedCategory || $scope.selectedCategory === "All") return true;
    return product.category === $scope.selectedCategory;
  };

  $scope.priceFilter = function(product) {
    return product.price >= $scope.priceRange.min && product.price <= $scope.priceRange.max;
  };

  $scope.searchFilterObj = function(product) {
    if (!$scope.searchText) return true;
    var txt = $scope.searchText.toLowerCase();
    return product.name.toLowerCase().indexOf(txt) !== -1 || (product.description && product.description.toLowerCase().indexOf(txt)!==-1);
  };

  $scope.sortFunction = function(product) {
    // return value used by orderBy depending on sortOption
    if ($scope.sortOption === 'price_asc') return product.price;
    if ($scope.sortOption === 'price_desc') return -product.price;
    if ($scope.sortOption === 'newest') return new Date(product.created).getTime() * -1;
    if ($scope.sortOption === 'popularity') return -product.popularity;
    return product.id;
  };

  // --- Cart functions ---
  $scope.addToCart = function(product, qty=1) {
    let item = $scope.cart.find(i=>i.id===product.id);
    if (item) item.qty += qty;
    else $scope.cart.push({ id: product.id, name: product.name, price: product.price, qty: qty, image: product.image });
    $scope.saveCart();
  };

  $scope.removeFromCart = function(item) {
    $scope.cart = $scope.cart.filter(i=>i.id !== item.id);
    $scope.saveCart();
  };

  $scope.cartTotal = function() {
    return $scope.cart.reduce((s,i)=>s + i.price * i.qty, 0);
  };

  // --- Wishlist functions ---
  $scope.toggleWish = function(product) {
    const exists = $scope.wishlist.find(i=>i.id===product.id);
    if (exists) {
      $scope.wishlist = $scope.wishlist.filter(i=>i.id!==product.id);
    } else {
      $scope.wishlist.push({ id: product.id, name: product.name, price: product.price, image: product.image });
    }
    $scope.saveWish();
  };

  $scope.isWished = function(product) {
    return !!$scope.wishlist.find(i=>i.id===product.id);
  };

  // --- Quick View Modal ---
  $scope.quickViewProduct = null;
  $scope.openQuickView = function(product, $event) {
    if ($event) $event.stopPropagation();
    $scope.quickViewProduct = angular.copy(product);
    $scope.quickViewQty = 1;
    document.body.classList.add('modal-open');
  };
  $scope.closeQuickView = function() {
    $scope.quickViewProduct = null;
    document.body.classList.remove('modal-open');
  };
  $scope.addQuickViewToCart = function() {
    if ($scope.quickViewProduct) {
      $scope.addToCart($scope.quickViewProduct, $scope.quickViewQty || 1);
      $scope.closeQuickView();
    }
  };

  // --- Route: product detail ---
  if ($routeParams.name) {
    const found = $scope.products.find(p => p.name === $routeParams.name);
    if (found) $scope.selectedProduct = found;
  }

  $scope.viewDetails = function(product) {
    $location.path('/product/' + encodeURIComponent(product.name));
  };

}]);