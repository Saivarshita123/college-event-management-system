export function validateEventBasics(date:string,registrationDeadline:string|undefined,seats:number){
  if(!date||Number.isNaN(new Date(date).getTime())) throw new Error("A valid event date is required");
  if(seats<1||!Number.isInteger(seats)) throw new Error("Capacity must be a whole number of at least 1");
  if(registrationDeadline&&new Date(registrationDeadline).getTime()>=new Date(date).getTime()) throw new Error("Registration deadline must be before the event");
}
export function normalizeRegistrationInput(name:string,email:string,studentId:string){const normalized={name:name.trim(),email:email.trim().toLowerCase(),studentId:studentId.trim()};if(!normalized.name||!normalized.email||!normalized.studentId)throw new Error("Name, email, and student ID are required");return normalized;}
export function countsTowardsCapacity(status:string){return status!=="cancelled"&&status!=="rejected";}
