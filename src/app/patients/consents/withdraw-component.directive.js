import _ from 'lodash';

import templateUrl from './withdraw-component.html';

function patientWithdrawComponent(session, $q) {
  return {
    scope: {
      patient: '='
    },
    template: templateUrl,
    link: (scope) => {
      scope.saving = false;
      scope.error = false;
      scope.user = session.user;

      // A patient is "current" while they have any current SYSTEM membership (see Patient.current() in radar)
      // so withdrawing ends all of them.
      scope.getCurrentSystemPatients = () => _.filter(scope.patient.getSystemPatients(), 'current');

      // "Reactivate" undoes the last withdrawal - only memberships with the latest to_date are reopened, so any
      // ended earlier stay ended.
      scope.getLastEndedSystemPatients = () => {
        const ended = _.filter(
          scope.patient.getSystemPatients(),
          (groupPatient) => !groupPatient.current && groupPatient.toDate
        );

        const getEndTime = (groupPatient) => new Date(groupPatient.toDate).getTime();
        const lastEnded = _.max(_.map(ended, getEndTime));

        return _.filter(ended, (groupPatient) => getEndTime(groupPatient) === lastEnded);
      };

      const setToDate = (groupPatients, toDate) => {
        scope.saving = true;
        scope.error = false;

        const savePromises = _.map(groupPatients, (groupPatient) => {
          groupPatient.toDate = toDate;
          return groupPatient.save();
        });

        $q.all(savePromises)
          .catch(() => {
            scope.error = true;
          })
          .finally(() => {
            scope.saving = false;
            scope.patient.reload();
          });
      };

      scope.withdraw = () => {
        setToDate(scope.getCurrentSystemPatients(), new Date().toISOString().slice(0, 10));
      };

      scope.reactivate = () => {
        setToDate(scope.getLastEndedSystemPatients(), null);
      };
    }
  };
}

patientWithdrawComponent.$inject = ['session', '$q'];

export default patientWithdrawComponent;
