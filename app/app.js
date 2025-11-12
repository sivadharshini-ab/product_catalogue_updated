var app = angular.module("productApp", ["ngRoute"]);

app.config(["$routeProvider", function($routeProvider) {
  $routeProvider
    .when("/", {
      templateUrl: "app/views/product-list.html",
      controller: "ProductController"
    })
    .when("/product/:name", {
      templateUrl: "app/views/product-detail.html",
      controller: "ProductController"
    })
    .otherwise({
      redirectTo: "/"
    });
}]);
