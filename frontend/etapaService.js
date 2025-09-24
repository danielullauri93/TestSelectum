angular.module('processApp')
.constant('API_BASE_URL', 'http://localhost:3000/api')
.factory('etapaService', function($http, API_BASE_URL) {
    return {
        getEtapas: function() {
            return $http.get(`${API_BASE_URL}/etapas`);
        },
        getHistorial: function() {
            return $http.get(`${API_BASE_URL}/historial`);
        },
        createEtapa: function(etapaData) {
            return $http.post(`${API_BASE_URL}/etapas`, etapaData);
        }
    };
});