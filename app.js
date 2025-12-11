angular.module('TypingTestApp', [])
  .controller('TypingController', function($scope, $interval) {
    $scope.paragraphs = [
      "The quick brown fox jumps over the lazy dog.",
      "Typing speed is a skill that improves with practice.",
      "JavaScript and AngularJS make the web interactive."
    ];

    function selectRandomParagraph() {
      return $scope.paragraphs[Math.floor(Math.random() * $scope.paragraphs.length)];
    }

    $scope.resetTest = function() {
      $scope.testParagraph = selectRandomParagraph();
      $scope.userInput = '';
      $scope.timeLeft = 60;
      $scope.started = false;
      $scope.testFinished = false;
      $scope.wpm = 0;
      $scope.accuracy = 100;
      $scope.wordCount = 0;
      $scope.errorCount = 0;
    };

    $scope.startTest = function() {
      if (!$scope.started) {
        $scope.started = true;
        $scope.intervalPromise = $interval(function() {
          $scope.timeLeft--;
          if ($scope.timeLeft <= 0) {
            $interval.cancel($scope.intervalPromise);
            $scope.finishTest();
          }
        }, 1000);
      }

      const typed = $scope.userInput || '';
      const original = $scope.testParagraph;
      const typedWords = typed.trim().split(/\s+/);
      const originalChars = original.split('');
      const typedChars = typed.split('');
      let correctChars = 0;
      let errors = 0;

      for (let i = 0; i < typedChars.length; i++) {
        if (typedChars[i] === originalChars[i]) correctChars++;
        else errors++;
      }

      $scope.wordCount = typedWords.filter(word => word !== '').length;
      $scope.errorCount = errors;
      const minutes = (60 - $scope.timeLeft) / 60;
      $scope.wpm = Math.round(($scope.wordCount / minutes) || 0);
      $scope.accuracy = Math.round((correctChars / original.length) * 100);
    };

    $scope.finishTest = function() {
      $scope.testFinished = true;
    };

    $scope.resetTest();
  });
