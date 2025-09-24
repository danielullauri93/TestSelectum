angular.module('processApp', [])
.constant('API_BASE_URL', 'http://localhost:3000/api')
.controller('ProcessController', function($scope, etapaService, $timeout) {
    $scope.etapas = [];
    $scope.historial = [];
    $scope.newEtapa = {};
    $scope.errorMessage = '';
    $scope.successMessage = '';
    $scope.isLoading = false;

    $scope.getEtapas = function() {
        $scope.isLoading = true;
        etapaService.getEtapas()
            .then(function(response) {
                $scope.etapas = response.data;
            })
            .catch(function(error) {
                console.error('Error al cargar etapas:', error);
                $scope.errorMessage = 'No pudimos cargar las etapas. Intenta de nuevo.';
            })
            .finally(function() {
                $scope.isLoading = false;
            });
    };

    $scope.getHistorial = function() {
        $scope.isLoading = true;
        etapaService.getHistorial()
            .then(function(response) {
                $scope.historial = response.data;
            })
            .catch(function(error) {
                console.error('Error al cargar historial:', error);
                $scope.errorMessage = 'No pudimos cargar el historial. Intenta de nuevo.';
            })
            .finally(function() {
                $scope.isLoading = false;
            });
    };

    $scope.addEtapa = function() {
        $scope.errorMessage = '';
        $scope.successMessage = '';
        $scope.isLoading = true;

        etapaService.createEtapa($scope.newEtapa)
            .then(function(response) {
                $scope.newEtapa = {};
                $scope.getEtapas();
                $scope.getHistorial();
                $scope.successMessage = 'Etapa añadida con éxito!';
                $timeout(function() {
                    $scope.successMessage = '';
                }, 3000);
            })
            .catch(function(error) {
                console.error('Error al añadir etapa:', error);
                if (error.data && error.data.error) {
                    $scope.errorMessage = error.data.error;
                } else {
                    $scope.errorMessage = 'Hubo un problema al añadir la etapa. ¿Está el servidor funcionando?';
                }
            })
            .finally(function() {
                $scope.isLoading = false;
            });
    };

    $scope.getEtapas();
    $scope.getHistorial();
});