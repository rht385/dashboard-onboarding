import React from "react";
import { Box, Button, Typography, TextField } from "@mui/material";
import { Formik, FieldArray, Form, Field } from "formik";
import { useAppDispatch, useAppSelector } from "../../hooks";
import { updateSongs, setStep } from "../../store/slices/onboardingSlice";
import { useNavigate } from "react-router-dom";

const Step2Songs: React.FC = () => {
  const dispatch = useAppDispatch();
  const songs = useAppSelector((s: any) => s.onboarding.songs);
  const navigate = useNavigate();

  return (
    <Box>
      <Typography variant="h6">Step 2 — Favorite Songs</Typography>
      <Formik
        initialValues={{ songs }}
        onSubmit={(values) => {
          dispatch(updateSongs(values.songs.filter(Boolean)));
          dispatch(setStep('payment'));
          navigate("/onboarding/add-songs");
        }}
      >
        {({ values }) => (
          <Form>
            <FieldArray name="songs">
              {(arrayHelpers) => (
                <div>
                  {values.songs && values.songs.length > 0
                    ? values.songs.map((_: any, index: number) => (
                        <div key={index} style={{ marginBottom: 8 }}>
                          <Field
                            name={`songs.${index}`}
                            as={TextField}
                            placeholder={`Song #${index + 1}`}
                            fullWidth
                          />
                          <Button
                            type="button"
                            onClick={() => arrayHelpers.remove(index)}
                          >
                            Remove
                          </Button>
                        </div>
                      ))
                    : null}
                  <Button type="button" onClick={() => arrayHelpers.push("")}>
                    Add Song
                  </Button>
                </div>
              )}
            </FieldArray>
            <Box mt={2} display="flex" gap={2}>
              <Button
                variant="outlined"
                onClick={() => {
                  dispatch(setStep('profile'));
                  navigate("/onboarding/profile");
                }}
              >
                Back
              </Button>
              <Button variant="contained" type="submit">
                Next
              </Button>
            </Box>
          </Form>
        )}
      </Formik>
    </Box>
  );
};

export default Step2Songs;
