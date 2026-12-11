import angular from 'angular';

import {
  patientConsentPermissionFactory,
  patientConsentsControllerFactory,
  patientConsentsComponent
} from './consents-component.directive';
import patientConsentModelFactory from './consent-model';
import patientWithdrawComponent from './withdraw-component.directive';

import templateUrl from './consents.html';

function config($stateProvider, storeProvider) {
  storeProvider.registerModel('patient-consents', 'PatientConsentModel');

  $stateProvider.state('patient.consents', {
    url: '/consents',
    template: templateUrl
  });
}

config.$inject = ['$stateProvider', 'storeProvider'];

export default angular.module('radar.patients.consents', [])
  .config(config)
  .factory('PatientConsentPermission', patientConsentPermissionFactory)
  .factory('PatientConsentsController', patientConsentsControllerFactory)
  .directive('patientConsentsComponent', patientConsentsComponent)
  .directive('patientWithdrawComponent', patientWithdrawComponent)
  .factory('PatientConsentModel', patientConsentModelFactory)
  .name;
