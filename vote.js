function checkVotingEligibility(age) {
    if(age>=18){
        return "Eligible";
    }
    return "Not Eligible";
}

console.log(checkVotingEligibility(67));